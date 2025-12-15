import axios from "axios"
import { SETTINGS } from "../../util/settings"

export const downloadPdf = (fileName: string) => {
    return axios.get(`${SETTINGS.API_URL}/download/pdf`, {
        params: { name: fileName },
        responseType: 'blob',
    })
}