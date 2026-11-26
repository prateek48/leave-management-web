type GraphQlError = { graphQLErrors?: readonly { message: string }[]; message: string };

export function messageOf(error: GraphQlError) {
  return error.graphQLErrors?.[0]?.message || error.message;
}
