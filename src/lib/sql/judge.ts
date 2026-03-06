/**
 * The Judge compares the User's ResultSet to the Secret Answer Key.
 * It checks for Row Count, Column Names, and Data Integrity.
 */
export const evaluateQuery = (userResults: any[], expectedResults: any[]): boolean => {
    if (userResults.length !== expectedResults.length) return false;
    
    // Convert to JSON strings for deep comparison
    const userStr = JSON.stringify(userResults);
    const expectedStr = JSON.stringify(expectedResults);
    
    return userStr === expectedStr;
  };