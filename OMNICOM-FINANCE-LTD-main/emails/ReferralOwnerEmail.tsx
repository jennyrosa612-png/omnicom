// components/emails/ReferralOwnerEmail.tsx
import {
    Body,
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

interface ReferralOwnerEmailProps {
    ownerName: string;
    referredUserEmail: string;
    date: string;
}

const baseUrl = process.env.NEXT_PUBLIC_APP_URL
    ? `${process.env.NEXT_PUBLIC_APP_URL}`
    : "https://omnicomfinance.ltd/";

export const ReferralOwnerEmail = ({
    ownerName,
    referredUserEmail,
    date,
}: ReferralOwnerEmailProps) => (
    <Html>
        <Head />
        <Preview>New Referral Registration on OMNICOM FINANCE LTD</Preview>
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
                        Hello {ownerName}!
                    </Heading>
                    <Section className="mb-6">
                        <Text className="mb-4">
                            Great news! Someone has used your referral link to join OMNICOM FINANCE LTD.
                        </Text>
                        <Text className="mb-4">
                            New member email: <strong>{referredUserEmail}</strong>
                        </Text>
                        <Text className="mb-4">
                            Date: {new Date(date).toLocaleDateString()}
                        </Text>
                        <Text className="mb-4">
                            Thank you for growing our community! When they make their first deposit, 
                            you'll earn a referral reward of $10.
                        </Text>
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
  