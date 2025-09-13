import axios from "axios"

const BASE_URL = "https://v6.exchangerate-api.com/v6/e46800c6491546b2054d3851/latest"

export async function exchangeRateApi(fromCurrency: string) {
  try {
    const res = await axios.get(`${BASE_URL}/${fromCurrency}`)
    return res.data
  } catch (error) {
    console.error("Erro na requisição: ", error)
  }
}
