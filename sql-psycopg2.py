import psycopg2

connection = psycopg2.connect(
    host="localhost", user="postgres", password="admin",
    dbname="chinook", port="5432")
cursor = connection.cursor()
# cursor.execute('select * from "album"')
# cursor.execute('select "name" from "artist"')
# cursor.execute('select * from "artist" where "name" = %s', ["Queen"])
cursor.execute('select * from "artist" where "artist_id" = %s', [51])
results = cursor.fetchall()
for result in results:
    print(result)
connection.close()
