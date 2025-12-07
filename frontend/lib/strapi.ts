import qs from 'qs'
import { cacheLife } from 'next/cache'

export const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337"

const QUERY_HOME_PAGE = {
  populate: {
    sections: {
      on: {
        "layout.hero-section": {
          populate: {
            image: {
              fields: ["url", "alternativeText"]
            },
            link: {
              populate: true
            }
          }
        }
      }
    }
  }
}

export async function getHomePage() {
  'use cache'
  cacheLife({ expire: 60 }) // cache for 60 seconds

  const query = qs.stringify(QUERY_HOME_PAGE)
  const response = await getStrapiData(`/api/home-page?${query}`)

  return response?.data
}

export async function getStrapiData(url: string) {
    try {
        const response = await fetch(`${STRAPI_API_URL}${url}`)

        if (!response.ok) {
            throw new Error("Network response was not ok")
        }

        return await response.json()
    } catch {
        console.error("Error fetching from Strapi")
        return null
    }
}