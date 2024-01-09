
class FormatDate {
    formatDate = (date: Date): string => date.toISOString().split('T')[0]
    
}

export { FormatDate };