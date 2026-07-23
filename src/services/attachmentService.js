import api from "../api/api";

export const uploadAttachment =
    async (problemId, file) => {

    const formData = new FormData();

    formData.append("file", file);

    const response =
        await api.post(
            `/api/attachments/upload/${problemId}`,
            formData,
            {
                headers: {
                    "Content-Type":
                    "multipart/form-data"
                }
            }
        );

    return response.data;
};

export const getAttachments =
    async (problemId) => {

    const response =
        await api.get(
            `/api/attachments/problem/${problemId}`
        );

    return response.data;
};

export const deleteAttachment =
    async (attachmentId) => {

    const response =
        await api.delete(
            `/api/attachments/${attachmentId}`
        );

    return response.data;
};