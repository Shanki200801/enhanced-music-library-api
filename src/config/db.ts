import { Sequelize } from "sequelize-typescript";
import { User } from "../models/User";
import { Artist } from "../models/Artist";
import { Album } from "../models/Album";
import { Track } from "../models/Track";
import { Favorite } from "../models/Favorite";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize({
  database: process.env.DATABASE_NAME || "music_library",
  dialect: "postgres",
  username: process.env.DATABASE_USER || "music",
  password: process.env.DATABASE_PASSWORD,
  host: process.env.DATABASE_HOST || "localhost",
  port: Number(process.env.DATABASE_PORT || 5433),
  models: [User, Artist, Album, Track, Favorite],
  logging: false,
});

export default sequelize;
