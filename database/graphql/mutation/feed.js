import { gql } from '@apollo/client';

export const ADD_FEED_POST = gql`
  mutation AddFeedPost(
    $user: JSON!
    $time: Int!
    $stats: JSON!
    $category: String!
    $description: String!
    $timestamp: String!
  ) {
    createFeed(
      user: $user
      time: $time
      stats: $stats
      category: $category
      description: $description
      timestamp: $timestamp
    ) {
      id
      category
    }
  }
`;

export const DELETE_FEED_POST = gql`
  mutation DeleteFeedPost($id: ID!) {
  deleteFeed(id: $id) 
  { 
    id
    category             
  }
}
`;