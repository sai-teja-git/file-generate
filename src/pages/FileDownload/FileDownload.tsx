import { Button } from 'primereact/button';
import { useEffect, useRef, useState } from 'react';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Toast } from 'primereact/toast';
import moment from 'moment';
import { downloadPdf } from './FileDownload.service';

export default function FileDownload() {

    const toast = useRef<Toast>(null);

    const [fileName, setFileName] = useState("");
    const [loadDownload, setLoadDownload] = useState(false)

    useEffect(() => {
        resetFileName()
    }, [])

    const resetFileName = () => {
        setFileName(`report_${moment().format("YYYY_MM_DD_HH_mm_ss")}`)
    }

    const downloadFile = async () => {
        setLoadDownload(true)
        try {
            const response = await downloadPdf(fileName)
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const fileURL = window.URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = fileURL;
            link.setAttribute('download', `${fileName}.pdf`);
            document.body.appendChild(link);
            link.click();

            document.body.removeChild(link);
            window.URL.revokeObjectURL(fileURL)
            toast.current?.show({
                severity: 'success', summary: 'Download Completed', detail: `"${fileName}" was downloaded`, life: 3000
            });
            resetFileName()
        } catch (e: any) {
            toast.current?.show({
                severity: 'error', summary: 'Download Failed', detail: e.message ?? "Unable to download file", life: 5000
            });
        } finally {
            setLoadDownload(false)
        }
    }

    return (
        <div className='h-screen w-full flex align-items-center justify-content-center'>
            <Toast ref={toast} position="top-center" />
            <div className="grid">
                <div className="col">
                    <Card>
                        <div className="p-inputgroup flex-1">
                            <InputText id='file-name' name='file-name' placeholder="Enter file name" value={fileName} disabled={loadDownload} onChange={e => setFileName(e.target.value)} />
                            <Button icon="fa-solid fa-rotate" outlined className="p-button" disabled={loadDownload} onClick={resetFileName} />
                        </div>
                        <div className='text-right mt-3'>
                            <Button label="Download" icon="fa-solid fa-arrow-down" iconPos="right" loading={loadDownload} onClick={downloadFile} />
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}
