import { Avatar, Button } from '@/components';
import { usePrimaryColor } from '@/hooks/useThemeStyles';
import tw from '@/libs/twrnc';
import { useUserRole } from '@/modules/auth/hooks';
import { useUserStore } from '@/store';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';



const ProfileCard = ({
  fullName = '',
  service = '',
  rating = 0,
  bio = '',
  style,
  isverified = false,
  handleChat = undefined,
  handleRate = undefined,
  handleEdit = undefined,
  profile_image_url = '',
  phoneNumber = ''
}) => {

  const role = useUserRole()
  const primary = usePrimaryColor();

  const profile = useUserStore(s => s.profile)
  return (
    <View style={[tw`p-4 bg-${primary}/5 flex-row rounded-2xl border border-${primary}/10 rounded-3xl`, style]}>
      <View style={tw` items-center gap-4 flex-1`}>
        <View style={tw` flex-row items-center gap-4 w-full`}>
          <Avatar
            firstname={fullName || ''}
            photoUrl={profile_image_url}
            size="xl"
          />

          <View style={tw` flex-1 `}>
            <View style={tw`flex-row items-center justify-between`}>
              <View style={tw`flex`}>
                <Text style={tw`font-medium text-base text-black`}>
                  {fullName || ''}
                </Text>

                <View style={tw`flex-row items-center justify-between mt-1`}>
                  <View style={tw`flex-row gap-1`}>
                    < FontAwesome name='wrench' size={16} color={tw.color(primary)} />
                    <Text style={tw`font-normal text-xs+ text-paragraph-light`}>
                      {service || ''}
                    </Text>
                  </View>

                  {rating && <View style={tw`ml-2 flex-row items-center gap-1`}>
                    <Text style={tw`font-normal text-xs+ text-black`}>
                      {((Number(rating || 0) / 100.0) * 5.0).toFixed(1)}
                    </Text>
                    <Ionicons
                      name="star"
                      size={14}
                      color={tw.color(`${primary}`)}
                    />
                  </View>}
                </View>
                {phoneNumber && <Text style={tw` mt-1 font-medium text-xs text-paragraph-light`}>
                  {phoneNumber || '0505000'}
                </Text>}


              </View>

              <View style={tw`flex-1`}>
                {isverified && (
                  <Ionicons
                    name="checkmark-circle"
                    size={24}
                    color={tw.color('${primary}')}
                  />
                )}
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={tw` items-end flex-col gap-3 `}>
            {handleEdit && <TouchableOpacity
              onPress={handleEdit}
              style={tw`flex-row items-center justify-center bg-card-light rounded-xl py-2 px-4`}>
              <Text style={tw`text-sm text-sub-paragraph-light font-semibold mr-1`}>Edit</Text>
              <FontAwesome name='edit' size={16} color={tw.color('sub-paragraph-light')} />
            </TouchableOpacity>}
            {handleChat && <TouchableOpacity
              onPress={handleChat}
              style={tw`flex-row items-center justify-center bg-${primary} rounded-xl py-2 px-4`}>
              <Text style={tw`text-sm text-white font-semibold mr-1`}>Chat</Text>
              <Ionicons name='chatbubble-outline' size={24} color={tw.color('white')} />
            </TouchableOpacity>}
            {handleRate && <TouchableOpacity
              onPress={handleRate}
              style={tw`flex-row items-center justify-center bg-white rounded-xl py-2 px-4`}>
              <Text style={tw`text-sm text-sub-paragraph-light font-semibold mr-1`}>Rate</Text>
              <Ionicons name='star-outline' size={24} color={tw.color('sub-paragraph-light')} />
            </TouchableOpacity>}
          </View>

        </View>
        <View style={tw`bg-card-light rounded-xl p-2 w-full`}>
          <Text style={tw`text-xs+ px-1 text-sub-paragraph-light`}>{
            bio || ''
          }</Text>
        </View>
      </View>

    </View >
  );
};

export default ProfileCard;
