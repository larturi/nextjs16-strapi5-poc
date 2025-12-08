import qs from 'qs'
import { cacheLife } from 'next/cache'
import { th } from 'zod/locales'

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

export async function registerUserService(userData: object) {
  const url = `${STRAPI_API_URL}/api/auth/local/register`

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    })

    const data = await response.json()
    console.log(data)
    return data
  } catch (error) {
    console.error("Error registering user:", error)
    throw error
  }
}

export async function loginUserService(userData: object) {
  const url = `${STRAPI_API_URL}/api/auth/local/login`

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    })

    const data = await response.json()
    console.log(data)
    return data
  } catch (error) {
    console.error("Error logging in user:", error)
    throw error
  }
}