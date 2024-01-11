
class FormatDate {
    formatDate = (date_created: Date): string => 
    date_created.toISOString().split('T')[0];
    
    // date_updated.toISOString().split('T')[0];
}

export { FormatDate };