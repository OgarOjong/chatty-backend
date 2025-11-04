import dotenv from 'dotenv';
//import { mongo } from 'mongoose';
import bunyan from 'bunyan';
import path from 'path';
dotenv.config({});

class Config {
  public DATABASE_URL: string | undefined;
  public JWT_TOKEN: string | undefined;
  public NODE_ENV: string | undefined;
  public SECRET_KEY_ONE: string | undefined;
  public SECRET_KEY_TWO: string | undefined;
  public CLIENT_URL: string | undefined;
  public REDIS_HOST: string | undefined;
  public LOG_LEVEL: string | undefined;

  private readonly DEFAULT_DATABASE_URL = 'mongodb://localhost:27017/chattyapp-backend';

  constructor() {
    this.DATABASE_URL = process.env.DATABASE_URL || this.DEFAULT_DATABASE_URL;
    this.JWT_TOKEN = process.env.JWT_TOKEN || '';
    this.NODE_ENV = process.env.NODE_ENV || '';
    this.SECRET_KEY_ONE = process.env.SECRET_KEY_ONE || '';
    this.SECRET_KEY_TWO = process.env.SECRET_KEY_TWO || this.DEFAULT_DATABASE_URL;
    this.CLIENT_URL = process.env.DATABASE_URL || '';
    this.REDIS_HOST = process.env.REDIS_HOST || '';
    this.LOG_LEVEL = process.env.LOG_LEVEL || '';
  }

  public createLogger(name: string): bunyan {
    return bunyan.createLogger({
      name,
      streams: [
        {
          level: this.LOG_LEVEL as bunyan.LogLevel,
          stream: process.stdout
        },
        {
          level: 'error',
          path: path.join(__dirname, '../logs/error.log')
        },
        {
          level: this.LOG_LEVEL as bunyan.LogLevel,
          path: path.join(__dirname, '../logs/combined.log')
        }
      ]
    });
  }
  public validateConfig(): void {
    console.log(this);
    for (const [key, value] of Object.entries(this)) {
      if (value === undefined) {
        throw new Error(`Configuration ${key} is undefined`);
      }
    }
  }
}

export const config: Config = new Config();
