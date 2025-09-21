export async function buscarTodas() {
  const url = "http://localhost:8080/entrevistas";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const json = await response.json();
    return json;
  } catch (error) {
    console.error(error.message);
    return null;
  }
}

export async function guardar(
  nombreEntrevistado,
  fechaPactada,
  resumen = null
) {
  const url = "http://localhost:8080/entrevistas";

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombreEntrevistado, fechaPactada, resumen }),
  });

  if (!response.ok) {
    let errorMsg = `Error ${response.status}`;
    try {
      const errData = await response.json();
      if (errData?.message) {
        errorMsg = errData.message;
      }
    } catch (_) {}
    throw new Error(errorMsg);
  }

  return await response.json();
}

export async function eliminar(idEntrevista) {
  try {
    const response = await fetch(
      `http://localhost:8080/entrevistas/${idEntrevista}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Error al eliminar la entrevista");
    }

    return await response.json();
  } catch (error) {
    console.error("❌ Error en entrevistaService.eliminar:", error);
    throw error;
  }
}
