package com.nammamela.model

import com.google.firebase.Timestamp

data class Seat(
    val id: String = "",
    val row: String = "",
    val number: Int = 0,
    var status: String = "available", // available, booked
    val bookedBy: String? = null,
    val updatedAt: Timestamp? = null
)
