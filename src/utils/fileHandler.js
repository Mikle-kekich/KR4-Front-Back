export function parseRoadmapJSON(json) {
  if (!json.name || typeof json.name !== 'string') {
    throw new Error('Поле "name" отсутствует или некорректно');
  }

  if (!Array.isArray(json.items)) {
    throw new Error('Поле "items" должно быть массивом');
  }

  json.items.forEach((item, index) => {
    if (!item.id || !item.title) {
      throw new Error(
        `Пункт ${index + 1}: отсутствуют обязательные поля "id" и "title"`
      );
    }
  });

  return true;
}
