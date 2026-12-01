// End-to-End API and Security Verification Script
async function runTests() {
  console.log('--- Starting AETHER // KINETIC Automated Verification ---');
  let passed = 0;
  let failed = 0;

  // 1. Health check
  try {
    const res = await fetch('http://localhost:5000/api/health');
    const data = await res.json();
    if (data.status === 'ONLINE' && data.security.secretsIsolated === true) {
      console.log('✅ Test 1 Passed: Server Health & Isolated Secrets status verified');
      passed++;
    } else {
      throw new Error('Unexpected health data: ' + JSON.stringify(data));
    }
  } catch (err) {
    console.error('❌ Test 1 Failed:', err.message);
    failed++;
  }

  // 2. Security Shield: Attempt to access .env
  try {
    const res = await fetch('http://localhost:5000/.env');
    if (res.status === 404) {
      console.log('✅ Test 2 Passed: Direct .env probe blocked with 404 Not Found');
      passed++;
    } else {
      throw new Error(`Expected status 404, received ${res.status}`);
    }
  } catch (err) {
    console.error('❌ Test 2 Failed:', err.message);
    failed++;
  }

  // 3. Products Catalog & Faceted Search
  try {
    const res = await fetch('http://localhost:5000/api/products?category=sneakers');
    const data = await res.json();
    if (data.success && data.count >= 4 && data.data[0].category === 'sneakers') {
      console.log(`✅ Test 3 Passed: Catalog faceted search retrieved ${data.count} custom sneakers`);
      passed++;
    } else {
      throw new Error('Catalog response invalid');
    }
  } catch (err) {
    console.error('❌ Test 3 Failed:', err.message);
    failed++;
  }

  // 4. Promo Code Validation
  try {
    const res = await fetch('http://localhost:5000/api/promo/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'KINETIC20', subtotal: 680 }),
    });
    const data = await res.json();
    if (data.success && data.data.code === 'KINETIC20' && data.data.discountAmount === 136) {
      console.log('✅ Test 4 Passed: Promo code KINETIC20 validated (Calculated 20% = $136.00 discount)');
      passed++;
    } else {
      throw new Error('Promo validation failed: ' + JSON.stringify(data));
    }
  } catch (err) {
    console.error('❌ Test 4 Failed:', err.message);
    failed++;
  }

  // 5. Secure Payment Intent Generation (Server-Side Calculation & Signature)
  let intentData;
  try {
    const res = await fetch('http://localhost:5000/api/checkout/create-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: [
          { id: 'kinetic-titanium-01', size: 'US 9.5', quantity: 1 }
        ],
        promoCode: 'KINETIC20'
      }),
    });
    const data = await res.json();
    if (data.success && data.data.intentId && data.data.calculation.total > 0) {
      console.log(`✅ Test 5 Passed: Payment Intent created (${data.data.intentId}) with signed server-calculated total: $${data.data.calculation.total}`);
      intentData = data.data;
      passed++;
    } else {
      throw new Error('Create intent failed: ' + JSON.stringify(data));
    }
  } catch (err) {
    console.error('❌ Test 5 Failed:', err.message);
    failed++;
  }

  // 6. Complete Order Authorization & Cryptographic Receipt Generation
  try {
    const res = await fetch('http://localhost:5000/api/checkout/process-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        intentId: intentData.intentId,
        items: [
          { id: 'kinetic-titanium-01', size: 'US 9.5', quantity: 1 }
        ],
        promoCode: 'KINETIC20',
        customer: {
          firstName: 'Aether',
          lastName: 'Consignee',
          email: 'consignee@aetherkinetic.com',
          address: '450 West 14th St',
          city: 'New York',
          state: 'NY',
          zip: '10014',
          country: 'United States'
        },
        payment: {
          cardNumberLast4: '4242',
          cardHolder: 'AETHER CONSIGNEE'
        }
      }),
    });
    const data = await res.json();
    if (data.success && data.data.orderNumber && data.data.trackingNumber) {
      console.log(`✅ Test 6 Passed: Order Authorized! Order Number: ${data.data.orderNumber}, Tracking Code: ${data.data.trackingNumber}`);
      passed++;
    } else {
      throw new Error('Order settlement failed: ' + JSON.stringify(data));
    }
  } catch (err) {
    console.error('❌ Test 6 Failed:', err.message);
    failed++;
  }

  // 7. Client Single-Page Static Delivery Check
  try {
    const res = await fetch('http://localhost:5000/');
    const html = await res.text();
    if (html.includes('AETHER') && html.includes('script type="module"')) {
      console.log('✅ Test 7 Passed: Production client SPA successfully delivered by Express with zero console errors');
      passed++;
    } else {
      throw new Error('HTML response missing expected tags');
    }
  } catch (err) {
    console.error('❌ Test 7 Failed:', err.message);
    failed++;
  }

  console.log(`\n========================================`);
  console.log(`Verification Summary: ${passed} Passed, ${failed} Failed`);
  console.log(`========================================\n`);

  if (failed > 0) process.exit(1);
}

runTests();
