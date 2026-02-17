/**
 * Google Sheets API v4 Utility
 */

export interface SheetRow {
    [key: string]: string | number | boolean;
}

export const extractSpreadsheetId = (url: string): string | null => {
    const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
    return match ? match[1] : null;
};

/**
 * Fetches data from a Google Sheet.
 * Requires the sheet to be public (Anyone with the link can view) or an API Key.
 * For production, OAuth2 is recommended.
 */
export async function fetchSheetData(spreadsheetId: string, range: string, apiKey?: string): Promise<any[][]> {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}?key=${apiKey}`;

    const response = await fetch(url);
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to fetch sheet data');
    }

    const data = await response.json();
    return data.values || [];
}

/**
 * Appends data to a Google Sheet.
 * Requires an Access Token (OAuth2).
 */
export async function appendSheetRow(spreadsheetId: string, range: string, values: any[], accessToken: string): Promise<void> {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED&key=`;

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            values: [values],
        }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to append sheet data');
    }
}

/**
 * Helper to map sheet rows (arrays) to objects based on headers
 */
export function mapRowsToObjects(rows: any[][]): any[] {
    if (rows.length < 2) return [];
    const headers = rows[0];
    return rows.slice(1).map(row => {
        const obj: any = {};
        headers.forEach((header, index) => {
            obj[header] = row[index];
        });
        return obj;
    });
}
