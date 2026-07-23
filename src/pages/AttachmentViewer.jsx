import { useParams } from "react-router-dom";

function AttachmentViewer() {

    const { attachmentId } = useParams();

    const fileUrl = `http://localhost:8080/api/attachments/view/${attachmentId}`;

    return (

        <div
            style={{
                width: "100%",
                height: "100vh"
            }}
        >

            <iframe src = {fileUrl}
                title ="Attachment Viewer"
                width="100%"
                height="100%"
            />

        </div>

    );
}

export default AttachmentViewer;