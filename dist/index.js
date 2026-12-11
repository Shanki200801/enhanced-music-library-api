"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = exports.app = void 0;
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = __importDefault(require("./config/db"));
exports.sequelize = db_1.default;
dotenv_1.default.config();
const app = (0, express_1.default)();
exports.app = app;
app.disable("x-powered-by");
app.use(express_1.default.json({ limit: "100kb" }));
const PORT = process.env.PORT || 3000;
// NOTE: `alter: true` mutates the schema on boot; use migrations for production.
// Only sync database when not in test environment
if (process.env.NODE_ENV !== 'test') {
    db_1.default
        .sync({ alter: true })
        .then(() => console.log("Database connected successfully"))
        .catch((err) => console.error("Database connection failed:", err));
}
app.get("/healthz", (req, res) => {
    res.json({ status: "ok" });
});
app.get("/", (req, res) => {
    res.send("Music Library API is running!");
});
if (process.env.NODE_ENV !== "test") {
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
}
