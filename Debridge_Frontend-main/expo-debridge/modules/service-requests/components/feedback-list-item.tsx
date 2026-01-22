import { Avatar } from "@/components"
import { useDynamcicColors } from "@/hooks/useThemeStyles"
import tw from "@/libs/twrnc"
import { usePublicServiceUser } from "@/modules/auth/hooks"
import { Ionicons } from "@expo/vector-icons"
import { Text, View } from "react-native"
import { useLead } from "../hooks"
import { useAllServiceTags } from "@/modules/profile/hooks/useServiceTags"
import { format } from "date-fns"

const starsInWordsArr = [
  'No Stars, Poor',
  'One Star, Poor',
  'Two Stars, Fair',
  'Three Stars, Average',
  'Four Stars, Good',
  'Five Stars, Excellent',
]

export const FeedbackListItem = ({
  comment,
  user_id,
  stars,
  lead_id,
  created_at,
}: {
  comment: string,
  lead_id: string,
  user_id: string,
  stars: number
  created_at: string
}) => {
  const { primary, heading } = useDynamcicColors()
  const { data: leadData } = useLead(lead_id)
  const { data: stags } = useAllServiceTags()
  const { data: userProfile } = usePublicServiceUser(user_id)

  const username = userProfile?.full_name || 'Anonymous'
  const userphoto = userProfile?.profile_image_url!
  const serviceName = stags?.find(stag => stag.id === leadData?.service_tag_id)?.name || 'Service'
  const starsInWords = starsInWordsArr[stars] || starsInWordsArr[0]

  console.log("FEEEED", { leadData, stags })

  return (
    <View style={tw`bg-card-light/1 rounded-xl p-4 mb-3 border border-${primary}/20`}>
      {/* Header: Service Name, Stars, and Date */}
      <View style={tw`flex-row items-center justify-between mb-3`}>
        <View style={tw`flex-row items-center gap-2 flex-1`}>
          <Text style={tw`text-base text-${heading} font-semibold`}>
            {serviceName} Job
          </Text>
          <View style={tw`flex-row items-center gap-0.5 bg-${primary}/10 px-2 py-0.5 rounded-full`}>
            <Ionicons name="star" size={14} color={tw.color(`${primary}`)} />
            <Text style={tw`text-xs text-${primary} font-medium ml-0.5`}>
              {stars}
            </Text>
          </View>
        </View>
        <Text style={tw`text-xs text-sub-paragraph-light`}>
          {format(new Date(created_at), 'MMM dd, yyyy')}
        </Text>
      </View>

      {/* User Info and Comment */}
      <View style={tw`flex-row gap-3 mb-3`}>
        <Avatar size="sm" photoUrl={userphoto} firstname={username} />
        <View style={tw`flex-1`}>
          <Text style={tw`text-sm text-${heading} font-medium mb-1`}>
            {username}
          </Text>
          <Text style={tw`text-sm text-paragraph-light leading-5`}>
            {comment ? `"${comment}"` : starsInWords}
          </Text>
        </View>
      </View>

      {/* Status Badge */}
      <View style={tw`items-end`}>
        <View style={tw`px-3 py-1 bg-green-500/10 rounded-full border border-green-500/30`}>
          <Text style={tw`text-xs text-green-600 font-medium`}>
            ✓ Completed
          </Text>
        </View>
      </View>
    </View>
  )
}
