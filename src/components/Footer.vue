<template>
  <footer class="bg-gray-800 text-white mt-20">
    <div class="max-w-8xl mx-auto px-4 py-12">
      <div class="grid md:grid-cols-3 gap-8">
        <div>
          <h3 class="text-xl font-bold mb-4">Couple Store</h3>
          <p class="text-gray-400">ផលិតផលគុណភាពល្អសម្រាប់គូស្នេហ៍</p>
        </div>
        <div>
          <h4 class="font-semibold mb-4">តំណភ្ជាប់ / Links</h4>
          <ul class="space-y-2 text-gray-400">
            <li><router-link to="/" class="hover:text-white transition">ទំព័រដើម / Home</router-link></li>
            <li><router-link to="/products" class="hover:text-white transition">ផលិតផល / Products</router-link></li>
            <li><router-link to="/about" class="hover:text-white transition">អំពីយើង / About</router-link></li>
            <li><router-link to="/contact" class="hover:text-white transition">ទំនាក់ទំនង / Contact</router-link></li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-4">ទំនាក់ទំនង / Contact</h4>
          <p class="text-gray-400">Email: info@couplestore.com</p>
          <p class="text-gray-400">Phone: +855 12 345 678</p>
        </div>
      </div>
      <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
        <p>&copy; 2024 Couple Store. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>