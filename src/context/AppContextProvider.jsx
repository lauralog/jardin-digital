import { AppContext } from "./AppContext";
import { useState, useMemo } from "react";
import generarEscala from "@/utils/generarEscala";


export const AppContextProvider = ({ children }) => {
    const [bpm, setBpm] = useState(100); //numero de bpm, sin ninguna conversion 
    const [tonica, setTonica] = useState(0); //nums del 0 al 11, siendo 0 un do, 1 un do#, 2 re…
    const [modo, setModo] = useState(0); //nums del 0 al 6, siendo 0 el jónico, 1 el dórico, 2 el frigio…
    const escala = useMemo(() => {
        return generarEscala(tonica, modo); // la escala se genera automaticamente como un array con las notas
    }, [tonica, modo]); //con esto se actualiza cada vez que hay un cambio en tonica o modo
    const [ruedaArmonica, setRuedaArmonica] = useState([1, 4, 5, 6]); //array con 4 números con los grados de los acordes, el 1 sería primer grado, 2 segundo…
    const [propsInstrumentos, setPropsInstrumentos] = useState({
        "pad": {
            "numNotas": 3, // se permiten 3, 4 o 5;
            "octava": 4// se permite 4 o 5
        },
        "arpegio": {
            "numNotas": 3, // se permiten 3, 4 o 5;
            "octava": 4,// se permite 4 o 5
            "velocidad": 16, //múltiplos de 2
        },
        "bateria": {
            "bombo":{
                "patron": "4", //4 (bombo a negras) o 2 (bombo en el 1 y la contra del 2)
                "spice": 100,
            },
            "caja":{
                "numNotas": "halfime", //se permite "halftime" (solo en 3er pulso), "normal" (en 2o y 4o pulso) y "contras" (la contra de todos los pulsos)
            },
            "charles":{
                "numNotas": 8, //se permite 8 (a corcheas), 4 (negras) y 16 (semis)
            }
        }
    });
    const value = { bpm, setBpm, tonica, setTonica, modo, setModo, escala, ruedaArmonica, setRuedaArmonica, propsInstrumentos, setPropsInstrumentos };
    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};