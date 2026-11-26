import { gql } from "@apollo/client";

export const DASHBOARD = gql`
  query Dashboard {
    me {
      id
      name
      email
      totalLeaves
      remainingLeaves
      leaves {
        id
        days
        status
        createdAt
      }
    }
  }
`;

export const APPLY_LEAVE = gql`
  mutation ApplyLeave($days: Int!) {
    applyLeave(days: $days) {
      id
    }
  }
`;
