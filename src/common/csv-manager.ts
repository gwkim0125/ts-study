import fs from "node:fs";

export class CsvManager {
  private readonly path: string;

  constructor() {
    this.path = "./data";
  }

  read = (fileName: string) => {
    const textData = fs.readFileSync(`${this.path}/${fileName}`).toString();
    const rows = textData.split("\n");
    const result = [];
    for (let i = 0; i < rows.length; i++) {
      result.push(rows[i].split(","));
    }
    return result;
  };
  write = (fileName: string, data: string) => {
    const filePath = `${this.path}/${fileName}`;
    fs.appendFileSync(filePath, data);
  };
}
