let counter = 0;
while (counter <= 10) {
  console.log(counter);
  counter += 1;
}

for (let a = 1; a <= 20; a = a + 1) {
  if (a % 2 === 0) {
    continue;
  }
  console.log(a);
}

for (let b = 1; b < 71; b++) {
  if (b % 7 !== 0) {
    continue;
  }
  console.log(b);
}

for (let n = 0; n < 100; n += 1) {
  if (n >= 100) {
    break;
  }
  console.log(n);
}

let c = 1;
while (c <= 20) {
  if (c % 3 === 0) {
    c++;
    continue;
  }
  console.log(c);
  c++;
}
