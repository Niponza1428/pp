import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const DetailScreen = ({ route, navigation }: any) => {
  const { product } = route.params;

  return (
    <ScrollView className="flex-1 bg-pink-50">
      {/* ภาพสินค้า */}
      <View className="bg-white">
        <Image
          className="w-full h-72 rounded-b-3xl"
          source={{ uri: product.image }}
          resizeMode="cover"
        />
      </View>

      <View className="p-6">
        {/* หมวดหมู่ */}
        <View className="bg-pink-200 rounded-full px-4 py-1 self-start mb-4">
          <Text className="text-pink-700 font-semibold text-sm">
            {product.category}
          </Text>
        </View>

        {/* ชื่อสินค้า */}
        <Text className="text-3xl font-bold text-gray-800 mb-2">
          {product.name}
        </Text>

        {/* ราคา */}
        <Text className="text-4xl font-black text-pink-600 mb-4">
          ฿ {product.price.toLocaleString()}
        </Text>

        {/* คำอธิบาย */}
        <Text className="text-gray-600 text-base leading-6 mb-6">
          {product.description}
        </Text>

        {/* สถานะสินค้า */}
        <View className="bg-green-100 rounded-2xl p-4 mb-6 border border-green-200">
          <View className="flex-row items-center">
            <Text className="text-2xl mr-2">🌿</Text>
            <View>
              <Text className="text-green-700 font-bold text-base">พร้อมจำหน่าย</Text>
              <Text className="text-green-600 text-sm">คงเหลือ {product.stock} ชิ้น</Text>
            </View>
          </View>
        </View>

        {/* คุณสมบัติเด่น */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-gray-800 mb-3">คุณสมบัติเด่น</Text>
          <View className="bg-white rounded-2xl p-4 border border-gray-200">
            {product.features.map((feature: string, index: number) => (
              <View key={index} className="flex-row items-start mb-2">
                <Text className="text-pink-500 text-lg mr-2">✨</Text>
                <Text className="text-gray-700 text-base flex-1">{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ปุ่มต่าง ๆ */}
        <View className="flex-row gap-3 mb-8">
          <TouchableOpacity
            className="flex-1 bg-pink-500 rounded-2xl py-4 items-center shadow-md"
            activeOpacity={0.8}
          >
            <Text className="text-white font-bold text-lg">🛒 เพิ่มในตะกร้า</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-white rounded-2xl px-6 py-4 items-center justify-center shadow-md"
            activeOpacity={0.8}
          >
            <Text className="text-2xl text-pink-500">❤️</Text>
          </TouchableOpacity>
        </View>

        {/* ปุ่มกลับ */}
        <TouchableOpacity
          className="bg-white rounded-2xl py-3 items-center shadow-sm"
          onPress={() => navigation.goBack()}
        >
          <Text className="text-gray-600 font-semibold text-base">กลับไปหน้าหลัก</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default DetailScreen
