package com.nammamela.adapter

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.bumptech.glide.Glide
import com.nammamela.R
import com.nammamela.model.Play

class PlayAdapter(
    private var plays: List<Play>,
    private val onBookClick: (Play) -> Unit
) : RecyclerView.Adapter<PlayAdapter.PlayViewHolder>() {

    class PlayViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val imgPoster: ImageView = view.findViewById(R.id.imgPoster)
        val tvName: TextView = view.findViewById(R.id.tvPlayName)
        val tvCategory: TextView = view.findViewById(R.id.tvCategory)
        val tvDuration: TextView = view.findViewById(R.id.tvDuration)
        val tvDescription: TextView = view.findViewById(R.id.tvDescription)
        val btnBook: Button = view.findViewById(R.id.btnBookItem)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): PlayViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_play, parent, false)
        return PlayViewHolder(view)
    }

    override fun onBindViewHolder(holder: PlayViewHolder, position: Int) {
        val play = plays[position]
        holder.tvName.text = play.name
        holder.tvCategory.text = play.category
        holder.tvDuration.text = play.duration
        holder.tvDescription.text = play.description

        Glide.with(holder.itemView.context)
            .load(play.posterUrl)
            .centerCrop()
            .placeholder(R.drawable.placeholder_drama)
            .into(holder.imgPoster)

        holder.btnBook.setOnClickListener { onBookClick(play) }
    }

    override fun getItemCount() = plays.size

    fun updateData(newPlays: List<Play>) {
        this.plays = newPlays
        notifyDataSetChanged()
    }
}
