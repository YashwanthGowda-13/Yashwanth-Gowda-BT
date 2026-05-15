package com.nammamela

import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.nammamela.adapter.PlayAdapter
import com.nammamela.databinding.ActivityHomeBinding
import com.nammamela.model.Play

class HomeActivity : AppCompatActivity() {

    private lateinit var binding: ActivityHomeBinding
    private lateinit var playAdapter: PlayAdapter

    private val localPlays = listOf(
        Play("1", "Veera Simha", "Historical", "2h 45m", "A powerful saga of a brave warrior defending his kingdom with honor and sacrifice.", "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1000"),
        Play("2", "Raja Huli", "Village Legend", "2h 30m", "A daring tale of a village youth standing up for justice and the power of true friendship.", "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1000"),
        Play("3", "Karna", "Mythology", "3h 15m", "The tragic and heroic story of the unsung hero of Mahabharata, known for his divine generosity.", "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1000"),
        Play("4", "Mallige Hoovu", "Musical Folk", "2h 15m", "A fragrant folk musical depicting innocent love and the colorful life in the rural heartlands.", "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=1000"),
        Play("5", "Sangolli Rayanna", "Patriotic Hero", "3h 0m", "The immortal story of the legendary warrior who led a guerrilla war against colonial rule.", "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=1000"),
        Play("6", "Namma Ooru", "Social / Comedy", "2h 20m", "A witty and heartfelt celebration of village life, deep-rooted traditions, and community bonds.", "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000")
    )

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityHomeBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupRecyclerView()

        binding.btnFanWall.setOnClickListener {
            startActivity(Intent(this, FanWallActivity::class.java))
        }
    }

    private fun setupRecyclerView() {
        playAdapter = PlayAdapter(localPlays) { selectedPlay ->
            // Open booking activity for the selected play
            val intent = Intent(this, BookingActivity::class.java)
            intent.putExtra("PLAY_NAME", selectedPlay.name)
            startActivity(intent)
        }
        
        binding.rvPlays.apply {
            layoutManager = LinearLayoutManager(this@HomeActivity)
            adapter = playAdapter
            setHasFixedSize(true)
        }
    }
}
