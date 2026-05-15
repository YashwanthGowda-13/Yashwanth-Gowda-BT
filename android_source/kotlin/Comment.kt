package com.nammamela.model

import com.google.firebase.Timestamp

data class Comment(
    val id: String = "",
    val userId: String = "",
    val userName: String = "Anonymous",
    val text: String = "",
    val createdAt: Timestamp? = null
)
