package com.nammamela.service

import com.google.ai.client.generativeai.GenerativeModel
import com.google.ai.client.generativeai.type.content

class GeminiService(apiKey: String) {

    private val model = GenerativeModel(
        modelName = "gemini-1.5-flash",
        apiKey = apiKey
    )

    suspend fun generateDescription(dramaName: String): String? {
        val prompt = "Write a traditional theatrical description for the play $dramaName under 100 words."
        return try {
            val response = model.generateContent(prompt)
            response.text
        } catch (e: Exception) {
            null
        }
    }

    suspend fun generateThankYouReply(comment: String): String? {
        val prompt = "Write a humble thank you reply to this audience comment: '$comment'"
        return try {
            val response = model.generateContent(prompt)
            response.text
        } catch (e: Exception) {
            null
        }
    }
}
