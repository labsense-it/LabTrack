// Helper function to convert Date to YYYY-MM-DD string
export const formatDateForInput = (date: Date | string | null | undefined): string => {
    if (!date) return "";
    const d = new Date(date);
    return d.toISOString().split('T')[0] ?? "";
};