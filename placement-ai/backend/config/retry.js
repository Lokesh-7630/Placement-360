export async function retryRequest(requestFunction, maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            return await requestFunction();
        } catch (error) {
            const message = error.message || "";

            const isTemporary =
                message.includes("503") ||
                message.includes("UNAVAILABLE") ||
                message.includes("429") ||
                message.includes("RESOURCE_EXHAUSTED");

            if (!isTemporary || attempt === maxRetries) {
                throw error;
            }

            const delay = 1000 * Math.pow(2, attempt);

            console.log(
                `Gemini temporarily unavailable. Retrying in ${delay / 1000}s...`
            );

            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}