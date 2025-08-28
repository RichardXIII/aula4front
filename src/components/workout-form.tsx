import { useState } from "react"
import type { Workout } from "../types/workout";

interface WorkoutFormProps {
    onAdd: (workout: Workout) => void;

}

export function WorkoutForm({ onAdd }: WorkoutFormProps){


    const [title, setTitle] = useState('');
    const [duration, setDuration] = useState(0);
    const [intensity, setIntensity] = useState(1);
    const [date, setDate] = useState("");

    function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        const workout = {
            title,
            duration,
            intensity,
            date, 
            
        };
        onAdd(workout as Workout);
        console.log(workout)
    }


    return (
        <form 
        onSubmit={handleSubmit}
        style={{
            display: "flex",
            flexDirection: "column",
            width: "80%",
            alignItems: "center",
            border: "1px, solid #cccc",
            justifyContent: "center",
            gap: "0.5rem",
        }}>

            <label htmlFor="">Titulo do treino</label>
            <input type="text" 
                id="workout-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="titulo do treino" 
                min={1}
                max={5}
                />

            <label htmlFor="">Duração(min)</label>
            <input type="number" 
                id="workout-duration"  
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                placeholder="Duração (min)" 
                />

            <label htmlFor="">Intensidade</label>
            <input type="text" 
                name="number" 
                id="workout-intensity"
                value={intensity} 
                onChange={(e) => setIntensity(Number(e.target.value))}
                placeholder="Intensidade" />

            <label htmlFor="">Dia de treino</label>
            <input type="date" 
                id="workout-date"  
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="Data de treino" 
                />

            
            
            
            <button type="submit">Adicionar treino</button>       
        </form>
    )
}