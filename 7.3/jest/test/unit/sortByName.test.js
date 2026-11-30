const sorting = require("../../app");

describe("Books names test suit", () => {
  it("Books names should be sorted in ascending order", () => {
    expect(
      sorting.sortByName([
        "Гарри Поттер",
        "Властелин Колец",
        "Волшебник изумрудного города",
      ])
    ).toEqual([
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ]);
  });

  it("Books names should be sorted when second name is greater (branch nameA < nameB)", () => {
    expect(sorting.sortByName(["Apple", "Banana"])).toEqual(["Apple", "Banana"]);
  });

  it("Books names should be sorted when first name is greater (branch nameA > nameB)", () => {
    expect(sorting.sortByName(["Banana", "Apple"])).toEqual(["Apple", "Banana"]);
  });

  it("Books names should stay in order when names are equal ignoring case (branch return 0)", () => {
    expect(sorting.sortByName(["apple", "Apple"])).toEqual(["apple", "Apple"]);
  });
});