import { Recurso } from '../types/recurso';

const API_URL = 'http://localhost:8080/recursos';

export const getRecursos = async (): Promise<Recurso[]> => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao buscar recursos');
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
};

export const createRecurso = async (recurso: Recurso): Promise<Recurso | null> => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(recurso),
        });
        if (!response.ok) throw new Error('Erro ao criar recurso');
        return await response.json();
    } catch (error) {
        console.error(error);
        return null;
    }
};