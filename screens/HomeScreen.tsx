import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { products } from './../data/products';

const HomeScreen = ({ navigation }: any) => {
  return (
    <ScrollView className="flex-1 bg-pink-50">
      <View className="p-6">

        {/* หัวข้อร้านค้า */}
        <Text className="text-4xl font-bold text-gray-800 mb-1">ร้านค้า 🛍️</Text>
        <Text className="text-lg text-gray-600 mb-6">เลือกดูสินค้าที่สนใจเลยนะคะ 💖</Text>

        {/* กล่องสินค้าแนะนำ */}
        <View className="bg-pink-200 rounded-3xl p-5 border border-pink-300 mb-6 shadow-sm">
          <Text className="text-pink-700 font-bold text-lg">✨ สินค้าแนะนำวันนี้ ✨</Text>
          <Text className="text-pink-600 text-sm mt-1">รายการพิเศษสำหรับคุณ</Text>
        </View>

        {/* รายการสินค้า */}
        <View className="flex-row flex-wrap justify-between">
          {products.map((p) => (
            <TouchableOpacity
              key={p.id}
              className="w-[48%] bg-white rounded-3xl mb-5 overflow-hidden shadow-md"
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Detail', { product: p })}
            >
              {/* รูปสินค้า */}
              <View className="bg-pink-100 h-40 justify-center items-center">
                <Image
                  source={{ uri: p.image }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>

              {/* รายละเอียดสินค้า */}
              <View className="p-4">

                {/* หมวดหมู่ */}
                <View className="bg-pink-100 rounded-full px-3 py-1 self-start mb-2">
                  <Text className="text-pink-600 text-xs font-semibold">
                    {p.category}
                  </Text>
                </View>

                {/* ชื่อสินค้า */}
                <Text className="text-base text-gray-800 font-bold mb-1">
                  {p.name}
                </Text>

                {/* ราคา */}
                <Text className="text-xl text-pink-500 font-black mb-2">
                  ฿ {p.price.toLocaleString()}
                </Text>

                {/* สต็อก */}
                <View className="bg-green-100 rounded-full px-3 py-1 self-start">
                  <Text className="text-[11px] text-green-700 font-semibold">
                    คงเหลือ {p.stock} ชิ้น 🍃
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  )
}

export default HomeScreen;
