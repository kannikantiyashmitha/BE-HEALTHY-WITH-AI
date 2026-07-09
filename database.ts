import fs from "fs";
import path from "path";
import { UserProfile, EyeScanReport } from "../src/types.js";

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "db.json");

interface DatabaseSchema {
  users: Record<string, UserProfile>;
  scans: EyeScanReport[];
}

function initDb(): DatabaseSchema {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const defaultDb: DatabaseSchema = {
      users: {},
      scans: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), "utf8");
    return defaultDb;
  }

  try {
    const data = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to parse database file, resetting database", error);
    const defaultDb: DatabaseSchema = {
      users: {},
      scans: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), "utf8");
    return defaultDb;
  }
}

let dbCache: DatabaseSchema = initDb();

function saveDb(): void {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(dbCache, null, 2), "utf8");
  } catch (error) {
    console.error("Failed to save database file", error);
  }
}

export const db = {
  getUser(phone: string): UserProfile | null {
    return dbCache.users[phone] || null;
  },

  saveUser(user: UserProfile): void {
    dbCache.users[user.phone] = user;
    saveDb();
  },

  getScans(phone: string): EyeScanReport[] {
    return dbCache.scans
      .filter((scan) => scan.userPhone === phone)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  addScan(scan: EyeScanReport): void {
    dbCache.scans.push(scan);
    saveDb();
  },

  deleteScan(id: string, phone: string): boolean {
    const initialLength = dbCache.scans.length;
    dbCache.scans = dbCache.scans.filter((scan) => !(scan.id === id && scan.userPhone === phone));
    if (dbCache.scans.length !== initialLength) {
      saveDb();
      return true;
    }
    return false;
  }
};
