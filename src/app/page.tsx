import { jsonReader } from "@/json";

export default async function Home(){
    const dados = await jsonReader();

   return (
    <div className="w-full h-screen flex flex-col justify-center items-center gap-3 dark">
      {dados.map((item: any) => (
        <div key={item.id} className="w-5/12 dark-card">
          <p className="font-bold">{item.enterprise}</p>
          <p className="text-sm text-gray-400">{item.level} {item.position}</p>

          <section className="w-full flex flex-row gap-2 items-center">
          <p className={item.response ? "positive" : "negative"}>Response</p>
          <p>-</p>
          <p className={item.interview ? "positive" : "negative"}>Interview</p>
          </section>
        </div>
      ))}
    </div>
   );
}