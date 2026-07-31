package org.example.service;

import org.example.dtos.request.CardPaymentRequestDto;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class CardService {

    private static final String UNLIMITED_CARD =
            "4242424242424242";

    private static final String MAX_100_CARD =
            "4000000000000100";

    private static final String MAX_500_CARD =
            "5555555555555555";

    private static final String MAX_1000_CARD =
            "4000000000001000";

    private static final String MAX_1500_CARD =
            "4111111111111111";

    private static final String MAX_5000_CARD =
            "4000000000005000";

    private static final String ZERO_BALANCE_CARD =
            "4000000000000000";

    private static final String DECLINED_CARD =
            "4000000000000002";

    private static final String EXPIRED_CARD =
            "4000000000000003";

    private static final String STOLEN_CARD =
            "4000000000000004";

    private static final String INSUFFICIENT_FUNDS_CARD =
            "4000000000000005";

    public CardValidationResult validatePayment(
            CardPaymentRequestDto request,
            BigDecimal amount
    ) {

        String cardNumber = request.cardNumber();

        if (UNLIMITED_CARD.equals(cardNumber)) {
            return approved(CardType.UNLIMITED);
        }

        if (MAX_100_CARD.equals(cardNumber)) {
            return validateLimit(
                    amount,
                    BigDecimal.valueOf(100),
                    CardType.MAX_100_EGP
            );
        }

        if (MAX_500_CARD.equals(cardNumber)) {
            return validateLimit(
                    amount,
                    BigDecimal.valueOf(500),
                    CardType.MAX_500_EGP
            );
        }

        if (MAX_1000_CARD.equals(cardNumber)) {
            return validateLimit(
                    amount,
                    BigDecimal.valueOf(1000),
                    CardType.MAX_1000_EGP
            );
        }

        if (MAX_1500_CARD.equals(cardNumber)) {
            return validateLimit(
                    amount,
                    BigDecimal.valueOf(1500),
                    CardType.MAX_1500_EGP
            );
        }

        if (MAX_5000_CARD.equals(cardNumber)) {
            return validateLimit(
                    amount,
                    BigDecimal.valueOf(5000),
                    CardType.MAX_5000_EGP
            );
        }

        if (ZERO_BALANCE_CARD.equals(cardNumber)) {
            return new CardValidationResult(
                    false,
                    "Card balance is 0 EGP",
                    CardType.ZERO_BALANCE
            );
        }

        if (DECLINED_CARD.equals(cardNumber)) {
            return new CardValidationResult(
                    false,
                    "Card was declined",
                    CardType.DECLINED
            );
        }

        if (EXPIRED_CARD.equals(cardNumber)) {
            return new CardValidationResult(
                    false,
                    "Card has expired",
                    CardType.EXPIRED
            );
        }

        if (STOLEN_CARD.equals(cardNumber)) {
            return new CardValidationResult(
                    false,
                    "Card reported stolen",
                    CardType.STOLEN
            );
        }

        if (INSUFFICIENT_FUNDS_CARD.equals(cardNumber)) {
            return new CardValidationResult(
                    false,
                    "Insufficient funds",
                    CardType.INSUFFICIENT_FUNDS
            );
        }

        return new CardValidationResult(
                false,
                "Invalid card number",
                CardType.INVALID
        );
    }

    private CardValidationResult validateLimit(
            BigDecimal amount,
            BigDecimal limit,
            CardType cardType
    ) {

        if (amount.compareTo(limit) > 0) {
            return new CardValidationResult(
                    false,
                    "Card limit exceeded (" + limit + " EGP)",
                    cardType
            );
        }

        return approved(cardType);
    }

    private CardValidationResult approved(
            CardType cardType
    ) {
        return new CardValidationResult(
                true,
                "Payment approved",
                cardType
        );
    }
}