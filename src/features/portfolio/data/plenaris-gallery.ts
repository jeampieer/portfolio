import type { ProjectImage } from "@/features/portfolio/types/portfolio.types";

// Demo-center screenshots with fictitious data, also published on https://plenaris.pe.
export const plenarisGallery: ProjectImage[] = [
    {
        src: "/images/projects/plenaris/01-agenda.webp",
        width: 1280,
        height: 800,
        title: { es: "Calendario mensual", en: "Monthly calendar" },
        alt: {
            es: "Calendario mensual de Plenaris en el Centro Demo con el 9 de diciembre seleccionado y las citas de ese día con datos ficticios.",
            en: "Plenaris monthly calendar in the Demo Center with December 9 selected and that day's appointments using fictitious data.",
        },
        caption: {
            es: "Citas por terapeuta con modalidad, asistencia y estado de pago. El aviso superior identifica la demo con datos ficticios.",
            en: "Appointments by therapist with modality, attendance and payment status. The top banner marks the demo's fictitious data.",
        },
    },
    {
        src: "/images/projects/plenaris/02-pacientes.webp",
        width: 1280,
        height: 800,
        title: { es: "Pacientes", en: "Patients" },
        alt: {
            es: "Listado de pacientes ficticios del Centro Demo con búsqueda por nombre, DNI o historia y filtro por estado.",
            en: "Demo Center list of fictitious patients with search by name, ID or record number and a status filter.",
        },
        caption: {
            es: "Pacientes con identificación, contacto y estado. Los nombres y números son de demostración.",
            en: "Patients with ID, contact and status. Names and numbers are demonstration data.",
        },
    },
    {
        src: "/images/projects/plenaris/03-documento-pdf.webp",
        width: 1280,
        height: 1077,
        title: { es: "Informe clínico en PDF", en: "Clinical PDF report" },
        alt: {
            es: "Primera página del PDF de una anamnesis ficticia con la marca del Centro Demo, datos de identificación y motivo de consulta.",
            en: "First page of a fictitious intake assessment PDF with the Demo Center brand, identification data and reason for consultation.",
        },
        caption: {
            es: "Recorte de la primera página de una anamnesis generada a partir de un borrador con texto ficticio.",
            en: "Crop of the first page of an intake assessment generated from a draft with fictitious text.",
        },
    },
    {
        src: "/images/projects/plenaris/04-finanzas.webp",
        width: 1280,
        height: 800,
        title: { es: "Finanzas del centro", en: "Center finances" },
        alt: {
            es: "Finanzas del Centro Demo con tarjetas de ganancia, cobros, gastos y entregas a terapeutas, y una tabla de ingresos por atención.",
            en: "Demo Center finances with cards for profit, collections, expenses and therapist payouts, and a table of income per session.",
        },
        caption: {
            es: "Ingresos por atención, entregas a terapeutas, caja y porcentajes de reparto. Los montos son ficticios.",
            en: "Income per session, therapist payouts, cash and revenue-split percentages. Amounts are fictitious.",
        },
    },
];
