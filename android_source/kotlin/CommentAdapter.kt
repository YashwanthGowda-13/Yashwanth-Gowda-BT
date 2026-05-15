package com.nammamela.adapter

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.nammamela.R
import com.nammamela.model.Comment
import java.text.SimpleDateFormat
import java.util.Locale

class CommentAdapter(private var comments: List<Comment>) : RecyclerView.Adapter<CommentAdapter.CommentViewHolder>() {

    class CommentViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val tvName: TextView = view.findViewById(R.id.tvUserName)
        val tvText: TextView = view.findViewById(R.id.tvCommentText)
        val tvDate: TextView = view.findViewById(R.id.tvDate)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): CommentViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_comment, parent, false)
        return CommentViewHolder(view)
    }

    override fun onBindViewHolder(holder: CommentViewHolder, position: Int) {
        val comment = comments[position]
        holder.tvName.text = comment.userName
        holder.tvText.text = comment.text
        
        val date = comment.createdAt?.toDate()
        if (date != null) {
            val sdf = SimpleDateFormat("dd MMM, hh:mm a", Locale.getDefault())
            holder.tvDate.text = sdf.format(date)
        } else {
            holder.tvDate.text = "Just now"
        }
    }

    override fun getItemCount() = comments.size

    fun updateData(newComments: List<Comment>) {
        this.comments = newComments
        notifyDataSetChanged()
    }
}
