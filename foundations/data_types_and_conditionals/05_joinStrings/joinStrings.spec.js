const values = require('./joinStrings')

describe('step 2', () => {
  test('firstName is Elias', () => {
    expect(values.firstName).toEqual('Elias');
  });
  test('lastName is Arlington', () => {
    expect(values.lastName).toEqual('Arlington');
  });
  test('thisYear is 2026', () => {
    expect(values.thisYear).toEqual(2026);
  });
  test('birthYear is 1996', () => {
    expect(values.birthYear).toEqual(1996);
  });
  test('greeting is properly output', () => {
    expect(values.greeting).toEqual('Hello! My name is Elias Arlington and I am 30 years old.');
  });
});

describe('step 3', () => {
  test('fullName is Elias Arlington', () => {
    expect(values.fullName).toEqual('Elias Arlington');
  });
  test('age is 30', () => {
    expect(values.age).toEqual(30);
  });
});
