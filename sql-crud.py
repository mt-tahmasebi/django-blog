from sqlalchemy import (
    create_engine, Column, Integer, String
)
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

db = create_engine(
    "postgresql://postgres:admin@localhost:5432/chinook")
base = declarative_base()


class Programmer(base):
    __tablename__ = "Programmer"
    id = Column(Integer, primary_key=True)
    first_name = Column(String)
    last_name = Column(String)
    gender = Column(String)
    nationality = Column(String)
    famous_for = Column(String)


Session = sessionmaker(db)
session = Session()
base.metadata.create_all(db)

# ada_lovelace = Programmer(
#     first_name="Me",
#     last_name="Meme",
#     gender="M",
#     nationality="British",
#     famous_for="A Programmer"
# )

# session.add(ada_lovelace)
# session.commit()

# programmers = session.query(Programmer)
# for programmer in programmers:
#     print(programmer.id, programmer.first_name +
#           " " + programmer.last_name, programmer.famous_for, sep=" | ")

# programmer = session.query(Programmer).filter_by(id=16).first()
# programmer.famous_for = "World president"
# session.commit()

# people = session.query(Programmer)
# for person in people:
#     if person.gender == "F":
#         person.gender = "Female"
#     elif person.gender == "M":
#         person.gender = "Male"
#     else:
#         print("Gender not defined")
#     session.commit()

fname = input("Enter first name: ")
lname = input("Enter last name: ")
programmer = session.query(Programmer).filter_by(
    first_name=fname, last_name=lname).first()
if programmer is not None:
    print("Programmer found" + ' ' + str(programmer.id))
    confirmation = input("Are you sure? (y/n)")
    if confirmation.lower() == "y":
        session.delete(programmer)
        session.commit()
    else:
        print("Programmer not deleted")
else:
    print("No records found!")

programmers = session.query(Programmer)
for programmer in programmers:
    print(programmer.id, programmer.first_name +
          " " + programmer.last_name, programmer.famous_for, sep=" | ")
