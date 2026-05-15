package com.nammamela.ui

import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.google.firebase.Timestamp
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Query
import com.nammamela.adapter.CommentAdapter
import com.nammamela.databinding.ActivityFanWallBinding
import com.nammamela.model.Comment

class FanWallActivity : AppCompatActivity() {

    private lateinit var binding: ActivityFanWallBinding
    private val db = FirebaseFirestore.getInstance()
    private lateinit var adapter: CommentAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityFanWallBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupRecyclerView()
        setupUI()
        listenForComments()
    }

    private fun setupRecyclerView() {
        adapter = CommentAdapter(emptyList())
        binding.rvComments.apply {
            layoutManager = LinearLayoutManager(this@FanWallActivity)
            adapter = this@FanWallActivity.adapter
        }
    }

    private fun setupUI() {
        binding.btnPost.setOnClickListener {
            val text = binding.etComment.text.toString()
            if (text.isNotEmpty()) {
                postComment(text)
            }
        }
    }

    private fun postComment(text: String) {
        val comment = Comment(
            userName = "Drama Fan",
            text = text,
            createdAt = Timestamp.now()
        )

        db.collection("comments")
            .add(comment)
            .addOnSuccessListener {
                binding.etComment.text.clear()
                Toast.makeText(this, "Comment posted!", Toast.LENGTH_SHORT).show()
            }
    }

    private fun listenForComments() {
        db.collection("comments")
            .orderBy("createdAt", Query.Direction.DESCENDING)
            .addSnapshotListener { snapshot, e ->
                if (e != null) {
                    Toast.makeText(this, "Error: ${e.message}", Toast.LENGTH_SHORT).show()
                    return@addSnapshotListener
                }
                
                if (snapshot != null) {
                    val comments = snapshot.toObjects(Comment::class.java)
                    adapter.updateData(comments)
                }
            }
    }
}
