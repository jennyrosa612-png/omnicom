import {
    Body,
    Button,
    Container,
    Head,
    Heading,
    Html,
    Img,
    Preview,
    Section,
    Text,
    Tailwind,
} from "@react-email/components";
import * as React from "react";

interface ReferralRewardEmailProps {
    userName: string;
    rewardAmount: number;
    referralType: 'referrer' | 'referred';
    referrerName?: string;
    referredUserName?: string;
}

const baseUrl = process.env.NEXT_PUBLIC_APP_URL
    ? `${process.env.NEXT_PUBLIC_APP_URL}`
    : "https://omnicomfinance.ltd/";

export const ReferralRewardEmail = ({
    userName,
    rewardAmount,
    referralType,
    referrerName,
    referredUserName,
}: ReferralRewardEmailProps) => {
    const isReferrer = referralType === 'referrer';
    
    return (
        <Html>
            <Head />
            <Preview>
                {isReferrer 
                    ? `Referral Reward Earned - $${rewardAmount}!` 
                    : `Welcome Bonus - $${rewardAmount} Referral Reward!`
                }
            </Preview>
            <Tailwind>
                <Body className="bg-gray-50">
                    <Container className="bg-white p-8 rounded-lg shadow-lg">
                        <Img
                            src={`${baseUrl}/images/omnicom.png`}
                            width="184"
                            height="75"
                            alt="Logo"
                            className="mx-auto my-8"
                        />

                        <Heading className="text-center text-2xl mb-4">
                            {isReferrer ? 'Referral Reward Earned!' : 'Welcome Bonus Earned!'}
                        </Heading>

                        <Section className="mb-6">
                            <Text className="mb-4">
                                Dear {userName},
                            </Text>

                            {isReferrer ? (
                                <Text className="mb-4">
                                    Congratulations! You've earned a referral reward of <strong>${rewardAmount}</strong> 
                                    because {referredUserName} successfully joined OMNICOM FINANCE LTD using your referral link.
                                </Text>
                            ) : (
                                <Text className="mb-4">
                                    Welcome to OMNICOM FINANCE LTD! You've earned a welcome bonus of <strong>${rewardAmount}</strong> 
                                    for joining through {referrerName}'s referral link.
                                </Text>
                            )}

                            <div className="bg-yellow-100 p-4 rounded-lg my-4 border-l-4 border-yellow-500">
                                <Text className="mb-2 text-center">
                                    <strong className="text-lg">Reward Amount: ${rewardAmount}</strong>
                                </Text>
                                <Text className="text-sm text-center text-gray-600">
                                    This amount has been added to your account balance
                                </Text>
                            </div>

                            <Text className="mb-4">
                                {isReferrer 
                                    ? "Keep sharing your referral link to earn more rewards!"
                                    : "Start exploring our investment opportunities and grow your wealth!"
                                }
                            </Text>
                        </Section>

                        <Section className="text-center">
                            <Button 
                                className="bg-yellow-600 text-black rounded-lg py-3 px-6"
                                href={`${baseUrl}/investment`}
                            >
                                {isReferrer ? 'View Your Referrals' : 'Start Investing'}
                            </Button>
                        </Section>

                        <Section className="mt-8">
                            <Text className="text-sm text-gray-500">
                                Best regards,<br/>
                                Omnicom Finance Team
                            </Text>
                        </Section>
                    </Container>
                </Body>
            </Tailwind>
        </Html>
    );
};
