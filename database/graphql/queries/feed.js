import {  gql } from '@apollo/client'
// Queries atualizadas sem o campo "workout" e incluindo "category" e "stats"
export const GET_FEED = gql`
  query GetFeed {
    allFeeds {
      id         
      user
      time
      stats
      category
      description
    }
  }
`

export const GET_FEED_BY_CATEGORY = gql`
  query GetFeedByCategory($category: String) {
     allFeeds(filter: { category: $category }) {
      id         
      user
      time
      stats
      category
      description
     }
  }
`