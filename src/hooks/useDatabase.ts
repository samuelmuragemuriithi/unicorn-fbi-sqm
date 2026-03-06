// src/hooks/useDatabase.ts
import { useState, useEffect } from 'react';
import initSqlJs, { Database, QueryExecResult } from 'sql.js';

export const useDatabase = () => {
  const [db, setDb] = useState<Database | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        // Explicitly check if the file exists before letting SQL.js try to load it
        const response = await fetch('/sql/sql-wasm.wasm');
        if (!response.ok) throw new Error(`WASM file not found at /sql/sql-wasm.wasm (Status: ${response.status})`);

        const SQL = await initSqlJs({
          // This bypasses the default locator and uses the absolute root path
          locateFile: () => `/sql/sql-wasm.wasm`,
        });

        const newDb = new SQL.Database();
        
        newDb.run(`
          -- LEVEL 1: Network Surveillance
          CREATE TABLE network_logs (id INTEGER PRIMARY KEY, mac_address TEXT, connection_time TEXT);
          INSERT INTO network_logs (mac_address, connection_time) VALUES 
            ('00:1A:2B:3C', '13:45'), ('0A:4B:1C:9D', '14:20'),
            ('FF:EE:DD:11', '15:10'), ('DE:AD:BE:EF', '10:00');

          -- LEVEL 2: Financial Intelligence
          CREATE TABLE suspects (id INTEGER PRIMARY KEY, name TEXT, status TEXT);
          INSERT INTO suspects (id, name, status) VALUES 
            (1, 'Vaxen', 'Active'), (2, 'NullPointer', 'Under Surveillance'), (3, 'Ghost', 'Unknown');

          CREATE TABLE transactions (id INTEGER PRIMARY KEY, suspect_id INTEGER, amount DECIMAL(10,2), merchant TEXT);
          INSERT INTO transactions (suspect_id, amount, merchant) VALUES 
            (1, 500.00, 'Star-Caps Coffee'), (2, 15000.50, 'Blackmarket Servers Inc'),
            (3, 25000.00, 'Private Jet Charters'), (1, 50.00, 'Metro Subway');
        `);
        
        setDb(newDb);
        console.log("✔ FBI Database Engine Online.");
      } catch (err: any) {
        console.error("SQL.js Initialization Error:", err);
        setError(`System Error: ${err.message}`);
      }
    };

    init();
  }, []);

  const runQuery = (sql: string): QueryExecResult | null => {
    if (!db) return null;
    try {
      const res = db.exec(sql);
      setError(null);
      return res[0]; 
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  return { runQuery, error };
};