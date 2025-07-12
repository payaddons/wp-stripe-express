<?php
if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly
?>

<section class="stripe-express-confirmation">
  <?php if(!$hideThankYou) echo '<h4 class="stripe-express-confirmation__thank-you">Thank you. Your payment has been received.</h4> ' ?>

  <?php if(!$hidePaymentDetail) {?>
  <h4>Payment details</h4>
  <div class="stripe-express-confirmation__section payment-detail">
    <div>DATE: <strong><?php echo esc_html($placeholder['date']); ?></strong></div>
    <div>EMAIL: <strong><?php echo esc_html($placeholder['customer.email']); ?></strong></div>
    <div>TOTAL: <strong><?php echo esc_html($placeholder['amount_currency']); ?></strong></div>
    <div>PAYMENT METHOD: 
      <strong>
        <?php if($placeholder['payment_method'] == 'card') {
          echo esc_html($placeholder['payment_method.card.brand'] . ' - ' . $placeholder['payment_method.card.last4']);
        } else {
          echo esc_html($placeholder['payment_method']);
        } ?>
      </strong>
    </div>
  </div>
  <?php } ?>

  <?php if(!$hideBillingDetail) {?>
  <h4>Billing details</h4>
  <div class="stripe-express-confirmation__section">
    <div><?php echo esc_html($placeholder['billing_detail.name']); ?></div>
    <div><?php echo esc_html(
    "{$placeholder['billing_detail.address.line1']}\n
    {$placeholder['billing_detail.address.line2']}\n
    {$placeholder['billing_detail.address.city']}, {$placeholder['billing_detail.address.state']} {$placeholder['billing_detail.address.postal_code']}\n
    {$placeholder['billing_detail.address.country']}"
    ); ?></div>
    <div><?php echo esc_html($placeholder['billing_detail.email']); ?></div>
    <div><?php echo esc_html($placeholder['billing_detail.phone']); ?></div>
  </div>
  <?php } ?>
  <p></p>
  <?php if(!$hideReceiptLink) {?>
  <p><span>You can download the </span><a href="<?php echo esc_url($placeholder['receipt.url']); ?>" target="_self"><span>receipt</span></a> here.</p>
  <?php } ?>
</section>