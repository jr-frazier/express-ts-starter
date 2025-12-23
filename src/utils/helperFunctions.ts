


export const filterSearch = <T>(searchTerm: string, data: T[], key: keyof T): T[] => {
    const term = searchTerm.toLowerCase();
    return data.filter(item => {
        const value = item[key];
        return typeof value === 'string' && value.toLowerCase().includes(term);
    });
};

export const paginateData = <T>(data: T[], pageNumber: number, pageSize: number): T[] => {
    const startIndex = (pageNumber - 1) * pageSize;
    return data.slice(startIndex, startIndex + pageSize);
};