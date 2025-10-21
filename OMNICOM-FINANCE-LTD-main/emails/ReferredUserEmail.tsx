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

interface ReferredUserEmailProps {
    userName: string;
    referrerName: string;
    date: string;
}

const baseUrl = process.env.NEXT_PUBLIC_APP_URL
    ? `${process.env.NEXT_PUBLIC_APP_URL}`
    : "https://omnicomfinance.ltd/";

export const ReferredUserEmail = ({
    userName,
    referrerName,
    date,
}: ReferredUserEmailProps) => (
    <Html>
        <Head />
        <Preview>Welcome to OMNICOM FINANCE LTD!</Preview>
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
                        Welcome to OMNICOM FINANCE LTD, {userName}!
                    </Heading>
                    <Section className="mb-6">
                        <Text className="mb-4">
                            You've been referred by <strong>{referrerName}</strong>. We're excited to have you join our platform!
                        </Text>
                        <Text className="mb-4">
                            Date: {new Date(date).toLocaleDateString()}
                        </Text>
                        <Text className="mb-4">
                            Start exploring our features and check out our special investment opportunities. 
                            You've also earned a welcome bonus of $10 for joining through a referral!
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
  