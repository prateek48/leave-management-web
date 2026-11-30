import { ApolloClient, HttpLink, InMemoryCache, from } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { onError } from "@apollo/client/link/error";
import { useAuthStore } from "../store/auth";

// In AWS the API lives on its own address (set at build time); locally the Vite proxy serves /graphql.
const httpLink = new HttpLink({ uri: import.meta.env.VITE_API_URL ?? "/graphql" });

const authLink = setContext((_, { headers }) => {
  const token = useAuthStore.getState().token;
  return {
    headers: {
      ...headers,
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  };
});

type CodedError = { extensions?: { code?: unknown } };

function isUnauthenticated(errors: readonly CodedError[] | undefined) {
  return errors?.some((error) => error.extensions?.code === "UNAUTHENTICATED") ?? false;
}

// When the gateway rejects the token (expired, invalid), drop it so RequireAuth sends the user to /login.
// The gateway currently answers a bad token with HTTP 500 and the error in the body, so check both places.
const logoutLink = onError(({ graphQLErrors, networkError }) => {
  const body = (networkError as { result?: { errors?: CodedError[] } } | null)?.result;
  const status = (networkError as { statusCode?: number } | null)?.statusCode;
  if (isUnauthenticated(graphQLErrors) || isUnauthenticated(body?.errors) || status === 401) {
    useAuthStore.getState().clearToken();
    void client.clearStore();
  }
});

export const client = new ApolloClient({
  link: from([logoutLink, authLink, httpLink]),
  cache: new InMemoryCache(),
});
