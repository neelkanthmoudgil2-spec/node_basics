function search(keyword) {
  console.log(`Search ${keyword}`);
}

function debounce(search, wait) {
  let timerId;

  return function (keyword) {
    clearTimeout(timerId);

    timerId = setTimeout(() => {
      search(keyword);
    }, wait);
  };
}

debounceSearch = debounce(search, 200);

debounceSearch("asd");
debounceSearch("asdi");
