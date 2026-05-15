package com.nammamela.adapter

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.RecyclerView
import com.nammamela.R
import com.nammamela.model.Seat

class SeatAdapter(
    private var seats: List<Seat>,
    private val onSeatSelected: (Seat?) -> Unit
) : RecyclerView.Adapter<SeatAdapter.SeatViewHolder>() {

    private var selectedSeatId: String? = null

    class SeatViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val imgSeat: ImageView = view.findViewById(R.id.imgSeat)
        val tvSeatName: TextView = view.findViewById(R.id.tvSeatName)
        val container: View = view.findViewById(R.id.seatContainer)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): SeatViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_seat, parent, false)
        return SeatViewHolder(view)
    }

    override fun onBindViewHolder(holder: SeatViewHolder, position: Int) {
        val seat = seats[position]
        holder.tvSeatName.text = "${seat.row}${seat.number}"

        // UI Logic based on status
        when {
            seat.status == "booked" -> {
                holder.container.background = ContextCompat.getDrawable(holder.itemView.context, R.drawable.bg_seat_booked)
                holder.imgSeat.setColorFilter(ContextCompat.getColor(holder.itemView.context, R.color.theatre_red))
                holder.itemView.isEnabled = false
            }
            selectedSeatId == seat.id -> {
                holder.container.background = ContextCompat.getDrawable(holder.itemView.context, R.drawable.bg_seat_selected)
                holder.imgSeat.setColorFilter(ContextCompat.getColor(holder.itemView.context, R.color.theatre_black))
                holder.tvSeatName.setTextColor(ContextCompat.getColor(holder.itemView.context, R.color.theatre_black))
            }
            else -> {
                holder.container.background = ContextCompat.getDrawable(holder.itemView.context, R.drawable.bg_seat_available)
                holder.imgSeat.setColorFilter(ContextCompat.getColor(holder.itemView.context, R.color.theatre_gold_half))
                holder.tvSeatName.setTextColor(ContextCompat.getColor(holder.itemView.context, R.color.theatre_gold_half))
                holder.itemView.isEnabled = true
            }
        }

        holder.itemView.setOnClickListener {
            if (seat.status == "booked") return@setOnClickListener
            
            selectedSeatId = if (selectedSeatId == seat.id) null else seat.id
            notifyDataSetChanged()
            onSeatSelected(seats.find { it.id == selectedSeatId })
        }
    }

    override fun getItemCount() = seats.size

    fun updateData(newSeats: List<Seat>) {
        this.seats = newSeats
        notifyDataSetChanged()
    }
}
