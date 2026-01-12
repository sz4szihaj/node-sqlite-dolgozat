import Database from "better-sqlite3";

const db= new Database("./data/cars.sqlite")

db.prepare(`
    CREATE TABLE IF NOT EXISTS cars(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    model TEXT,
    brand TEXT,
    year INTEGER
    )
    `).run()

export const GetAllCars=()=>db.prepare("SELECT * FROM cars").all()
export const GetCarById=(id)=>db.prepare("SELECT * FROM cars WHERE id=?").get(id)
export const CreateCar=(model,brand,year)=>db.prepare("INSERT INTO cars (model,brand,year) VALUES(?,?,?)").run(model,brand,year)
export const UpdateCar=(id,model,brand,year)=>db.prepare("UPDATE cars SET model=?,brand=?,year=? WHERE id=?").run(model,brand,year,id)

export default db