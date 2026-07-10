![Orbita Market Bruno Collections баннер](images/Banner.png)

Коллекция запросов для ручного и автоматизированного тестирования REST API платформы Orbita Market с помощью Bruno.

🚀 🪐 Ссылка: [orbita-market-bruno-report.s3-website.cloud.ru](https://orbita-market-bruno-report.s3-website.cloud.ru/)

## Технологии

| Технология                                                      | Роль                                        |
| --------------------------------------------------------------- | ------------------------------------------- |
| [Bruno](https://www.usebruno.com/)                              | API-клиент и среда выполнения запросов      |
| [Bruno CLI](https://docs.usebruno.com/bru-cli/overview) (`bru`) | Консольный раннер для автоматизации запуска |

## Предварительные требования

- Работающий экземпляр приложения Orbita Market
- Node.js: 18+ (для запуска через CLI-раннер)

## Установка Bruno

### Десктопное приложение

Скачайте и установите Bruno с [официального сайта](https://www.usebruno.com/downloads), через меню **Open Collection** укажите путь к папке с коллекцией.

![Bruno app — интерфейс 1](images/Bruno%20app%201.png)

![Bruno app — интерфейс](images/Bruno%20app%202.png)

### CLI-раннер (`bru`)

Установите пакет глобально:

```bash
npm install -g @usebruno/cli
```

[Документация](https://docs.usebruno.com/bru-cli/overview)

## Выбор окружения перед запуском

В коллекции по-умолчанию доступно окружение **"Docker"** с переменными подключения к локальному серверу.

**В десктопном приложении:** выберите окружение в выпадающем меню в правом верхнем углу интерфейса, либо создайте своё, переопределив необходимые параметры.

**Через CLI-раннер:** передайте имя окружения через флаг `--env`:

```bash
bru run --env Docker
```

## Переопределение заголовка X-User-Id

Все запросы коллекции по умолчанию отправляют заголовок `X-User-Id: test-user-id-1`, заданный на уровне коллекции в `opencollection.yml`.

**В десктопном приложении:** откройте настройки коллекции (иконка «...» рядом с её названием → **Settings** → вкладка **Headers**) и измените значение `X-User-Id` на нужное.

**Через CLI-раннер:** перед запуском отредактируйте значение заголовка в файле `opencollection.yml`:

```yaml
request:
  headers:
    - name: X-User-Id
      value: <ваш-user-id>
```

## Запуск через CLI-раннер

Запуск всей коллекции:

```bash
bru run --env Docker
```

Запуск отдельной папки (сервиса):

```bash
bru run "Orders service" --env Docker
bru run "Payments service" --env Docker
```

Запуск с генерацией HTML-отчёта:

```bash
bru run --env Docker --reporter-html results.html
```

![Bruno console runner](images/Bruno%20console%20runner.png)

## Просмотр HTML-отчёта

После запуска с флагом `--reporter-html` откройте сгенерированный файл `results.html` в браузере.

![Bruno HTML report](images/Bruno%20HTML%20report%201.png)

![Bruno HTML report — детали](images/Bruno%20HTML%20report%202.png)
