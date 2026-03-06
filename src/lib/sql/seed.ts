/**
 * This script seeds the initial "Evidence Locker" with suspects and logs.
 */
export const initSeedData = (db: any) => {
    db.run(`
      -- Create Suspects Table
      CREATE TABLE suspects (
        id INTEGER PRIMARY KEY,
        name TEXT,
        alias TEXT,
        clearance_level INT
      );
  
      -- Create Network Logs Table
      CREATE TABLE network_logs (
        id INTEGER PRIMARY KEY,
        mac_address TEXT,
        connection_time TEXT,
        data_transferred_mb INT
      );
  
      -- Insert Sample Leads
      INSERT INTO suspects (name, alias, clearance_level) VALUES 
        ('John Vaxen', 'Vaxen', 5),
        ('Sarah Connor', 'NullPointer', 3),
        ('Unknown Entity', 'Unicorn', 9);
  
      INSERT INTO network_logs (mac_address, connection_time, data_transferred_mb) VALUES 
        ('00:1A:2B:3C', '13:45', 120),
        ('0A:4B:1C:9D', '14:20', 4500),
        ('FF:EE:DD:11', '15:10', 890);
    `);
  };