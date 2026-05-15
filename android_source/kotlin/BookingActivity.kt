package com.nammamela.ui

import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.GridLayoutManager
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.FieldValue
import com.nammamela.databinding.ActivityBookingBinding
import com.nammamela.model.Seat
import com.nammamela.adapter.SeatAdapter

class BookingActivity : AppCompatActivity() {

    private lateinit var binding: ActivityBookingBinding
    private lateinit var seatAdapter: SeatAdapter
    private val db = FirebaseFirestore.getInstance()
    private var currentSelectedSeat: Seat? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityBookingBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupRecyclerView()
        listenToSeats()

        binding.btnBack.setOnClickListener { finish() }
        
        binding.btnConfirm.setOnClickListener {
            confirmBooking()
        }
    }

    private fun setupRecyclerView() {
        seatAdapter = SeatAdapter(emptyList()) { seat ->
            currentSelectedSeat = seat
            if (seat != null) {
                binding.tvSelectedSeat.text = "Seat ${seat.row}${seat.number}"
                binding.cardBooking.visibility = View.VISIBLE
            } else {
                binding.cardBooking.visibility = View.GONE
            }
        }
        
        binding.rvSeats.apply {
            layoutManager = GridLayoutManager(this@BookingActivity, 4)
            adapter = seatAdapter
        }
    }

    private fun listenToSeats() {
        db.collection("seats")
            .orderBy("row")
            .orderBy("number")
            .addSnapshotListener { snapshot, e ->
                if (e != null) {
                    Toast.makeText(this, "Listen failed: ${e.message}", Toast.LENGTH_SHORT).show()
                    return@addSnapshotListener
                }

                if (snapshot != null && !snapshot.isEmpty) {
                    val seatList = snapshot.toObjects(Seat::class.java)
                    seatAdapter.updateData(seatList)
                } else {
                    // If no seats, initialize them for the project demo
                    initializeSeats()
                }
            }
    }

    private fun initializeSeats() {
        val rows = listOf("A", "B", "C", "D", "E", "F")
        val batch = db.batch()
        for (row in rows) {
            for (i in 1..4) {
                val seatId = "$row$i"
                val seat = Seat(id = seatId, row = row, number = i, status = "available")
                batch.set(db.collection("seats").document(seatId), seat)
            }
        }
        batch.commit()
    }

    private fun confirmBooking() {
        val seat = currentSelectedSeat ?: return
        
        binding.btnConfirm.isEnabled = false
        
        val seatUpdate = mapOf(
            "status" to "booked",
            "bookedBy" to "User123", // Replace with actual Auth ID
            "updatedAt" to FieldValue.serverTimestamp()
        )

        db.collection("seats").document(seat.id)
            .update(seatUpdate)
            .addOnSuccessListener {
                Toast.makeText(this, "Seat ${seat.row}${seat.number} Booked!", Toast.LENGTH_LONG).show()
                binding.cardBooking.visibility = View.GONE
                currentSelectedSeat = null
            }
            .addOnFailureListener { e ->
                Toast.makeText(this, "Booking failed: ${e.message}", Toast.LENGTH_SHORT).show()
                binding.btnConfirm.isEnabled = true
            }
    }
}
